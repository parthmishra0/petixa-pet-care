package com.petixa.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.ServiceConnection;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.support.customtabs.ICustomTabsCallback;
import android.support.customtabs.ICustomTabsService;
import android.widget.Toast;

import java.util.List;

/**
 * Opens petixa.in full screen in the phone's browser as a Trusted Web Activity (TWA).
 * Chrome checks https://petixa.in/.well-known/assetlinks.json; when it lists this app's
 * signing key, the site shows with no address bar, like a normal app. Sign-in, Google
 * sign-in, cookies and the pet game all work as they do in Chrome.
 *
 * This is a small hand-written version of Google's android-browser-helper LauncherActivity.
 */
public class LauncherActivity extends Activity {
    private static final String HOME = "https://petixa.in/";
    private static final String ACTION_CUSTOM_TABS = "android.support.customtabs.action.CustomTabsService";
    private static final String EXTRA_SESSION = "android.support.customtabs.extra.SESSION";
    private static final String EXTRA_TWA = "android.support.customtabs.extra.LAUNCH_AS_TRUSTED_WEB_ACTIVITY";
    private static final String EXTRA_TOOLBAR_COLOR = "android.support.customtabs.extra.TOOLBAR_COLOR";
    private static final String EXTRA_INSTANT_APPS = "android.support.customtabs.extra.EXTRA_ENABLE_INSTANT_APPS";
    private static final int PETIXA_RED = 0xFFDC2626;
    private static final long CONNECT_TIMEOUT_MS = 4000;
    private static final String[] PREFERRED = {
            "com.android.chrome", "com.chrome.beta", "com.chrome.dev", "com.chrome.canary",
            "com.microsoft.emmx", "com.sec.android.app.sbrowser", "com.brave.browser",
    };

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final ICustomTabsCallback.Stub callback = new Callback();
    private ServiceConnection connection;
    private boolean launched;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (savedInstanceState != null && savedInstanceState.getBoolean("launched")) {
            // Coming back after Android closed the app in the background: the site is already open.
            finish();
            return;
        }
        final Uri url = pageToOpen(getIntent());
        final String browser = pickBrowser();
        if (browser == null) {
            openInAnyBrowser(url);
            return;
        }
        connection = new ServiceConnection() {
            @Override
            public void onServiceConnected(ComponentName name, IBinder service) {
                if (launched) return;
                try {
                    ICustomTabsService tabs = ICustomTabsService.Stub.asInterface(service);
                    tabs.warmup(0);
                    if (tabs.newSession(callback)) {
                        launch(browser, url, callback.asBinder(), true);
                        return;
                    }
                } catch (Exception e) {
                    // fall through to a plain tab
                }
                launch(browser, url, null, false);
            }

            @Override
            public void onServiceDisconnected(ComponentName name) {
            }
        };
        Intent bind = new Intent(ACTION_CUSTOM_TABS).setPackage(browser);
        boolean bound;
        try {
            bound = bindService(bind, connection, Context.BIND_AUTO_CREATE | Context.BIND_WAIVE_PRIORITY);
        } catch (SecurityException e) {
            bound = false;
        }
        if (!bound) {
            connection = null;
            launch(browser, url, null, false);
            return;
        }
        handler.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (!launched && !isFinishing()) launch(browser, url, null, false);
            }
        }, CONNECT_TIMEOUT_MS);
    }

    /** Opens the site in the chosen browser. With a session it opens as the full-screen app. */
    private void launch(String browser, Uri url, IBinder session, boolean asApp) {
        if (launched || isFinishing()) return;
        launched = true;
        Intent intent = new Intent(Intent.ACTION_VIEW, url);
        intent.setPackage(browser);
        Bundle sessionBundle = new Bundle();
        sessionBundle.putBinder(EXTRA_SESSION, session);
        intent.putExtras(sessionBundle);
        intent.putExtra(EXTRA_TOOLBAR_COLOR, PETIXA_RED);
        intent.putExtra(EXTRA_INSTANT_APPS, false);
        if (asApp) intent.putExtra(EXTRA_TWA, true);
        try {
            startActivity(intent);
        } catch (ActivityNotFoundException e) {
            launched = false;
            openInAnyBrowser(url);
        }
    }

    private void openInAnyBrowser(Uri url) {
        launched = true;
        try {
            Intent view = new Intent(Intent.ACTION_VIEW, url).addCategory(Intent.CATEGORY_BROWSABLE);
            // Never hand the link back to this app.
            String other = defaultBrowser();
            if (other != null) view.setPackage(other);
            startActivity(view);
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, R.string.no_browser, Toast.LENGTH_LONG).show();
        }
        finish();
    }

    /** A petixa.in link that opened the app goes to that page; anything else opens the home page. */
    private static Uri pageToOpen(Intent intent) {
        Uri data = intent == null ? null : intent.getData();
        if (data != null && "https".equals(data.getScheme())) {
            String host = data.getHost();
            if ("petixa.in".equals(host) || "www.petixa.in".equals(host)) return data;
        }
        return Uri.parse(HOME);
    }

    /** Chrome first, then other browsers that can show a full-screen site, then the default one. */
    private String pickBrowser() {
        PackageManager pm = getPackageManager();
        List<ResolveInfo> services = pm.queryIntentServices(new Intent(ACTION_CUSTOM_TABS), 0);
        if (services == null || services.isEmpty()) return null;
        for (String preferred : PREFERRED) {
            for (ResolveInfo info : services) {
                if (info.serviceInfo != null && preferred.equals(info.serviceInfo.packageName)) return preferred;
            }
        }
        String fallback = defaultBrowser();
        for (ResolveInfo info : services) {
            if (info.serviceInfo != null && info.serviceInfo.packageName.equals(fallback)) return fallback;
        }
        return services.get(0).serviceInfo != null ? services.get(0).serviceInfo.packageName : null;
    }

    private String defaultBrowser() {
        Intent probe = new Intent(Intent.ACTION_VIEW, Uri.parse("https://www.example.com/"))
                .addCategory(Intent.CATEGORY_BROWSABLE);
        ResolveInfo info = getPackageManager().resolveActivity(probe, PackageManager.MATCH_DEFAULT_ONLY);
        if (info == null || info.activityInfo == null) return null;
        String pkg = info.activityInfo.packageName;
        if ("android".equals(pkg) || getPackageName().equals(pkg)) return null; // the "choose an app" screen
        return pkg;
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        outState.putBoolean("launched", launched);
    }

    @Override
    protected void onRestart() {
        super.onRestart();
        // The person pressed Back out of the site: close the app instead of showing the splash.
        if (launched) finish();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        handler.removeCallbacksAndMessages(null);
        if (connection != null) {
            try {
                unbindService(connection);
            } catch (IllegalArgumentException ignored) {
            }
            connection = null;
        }
    }

    /** Chrome reports page events here; Petixa doesn't need them. */
    private static class Callback extends ICustomTabsCallback.Stub {
        @Override public void onNavigationEvent(int navigationEvent, Bundle extras) {}
        @Override public void extraCallback(String callbackName, Bundle args) {}
        @Override public void onMessageChannelReady(Bundle extras) {}
        @Override public void onPostMessage(String message, Bundle extras) {}
        @Override public void onRelationshipValidationResult(int relation, Uri origin, boolean result, Bundle extras) {}
        @Override public Bundle extraCallbackWithResult(String callbackName, Bundle args) { return null; }
        @Override public void onActivityResized(int height, int width, Bundle extras) {}
        @Override public void onWarmupCompleted(Bundle extras) {}
        @Override public void onActivityLayout(int left, int top, int right, int bottom, int state, Bundle extras) {}
        @Override public void onMinimized(Bundle extras) {}
        @Override public void onUnminimized(Bundle extras) {}
    }
}
