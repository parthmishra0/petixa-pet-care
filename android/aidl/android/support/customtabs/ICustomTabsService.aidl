// The two calls Petixa needs from androidx.browser's ICustomTabsService (Apache 2.0), same transaction ids.
package android.support.customtabs;

import android.support.customtabs.ICustomTabsCallback;

interface ICustomTabsService {
    boolean warmup(long flags) = 1;
    boolean newSession(in ICustomTabsCallback callback) = 2;
}
