/**
 * sync-user.js
 * Silently refreshes the logged-in user's localStorage data from the DB.
 * Call syncUserFromDB(callback) on any page that shows user profile data.
 */
function syncUserFromDB(callback) {
    var userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userData.loggedIn || !userData.identifier) {
        if (callback) callback(userData);
        return;
    }
    fetch('/api/auth/profile/' + encodeURIComponent(userData.identifier))
        .then(function(r) { return r.json(); })
        .then(function(data) {
            if (data.success && data.user) {
                // Only merge the current user's own data — never expose other users
                var merged = Object.assign({}, userData, data.user, {
                    loggedIn:  userData.loggedIn,
                    loginTime: userData.loginTime,
                    avatar:    userData.avatar || data.user.photoData || ''
                });
                localStorage.setItem('user', JSON.stringify(merged));
                if (callback) callback(merged);
            } else {
                if (callback) callback(userData);
            }
        })
        .catch(function() {
            if (callback) callback(userData);
        });
}
// NOTE: syncLocalUsersToDB removed — sending all users' data to server is a privacy risk.
