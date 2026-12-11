#include <bits/stdc++.h>
#define test   \
    int tc;    \
    cin >> tc; \
    while (tc--)

#define ll long long
#define nl '\n'
using namespace std;
void solve()
{
    int l, a, b;
    cin >> l >> a >> b;

    vector<char> aubrey(l, false);
    vector<char> sunny(l, false);

    int cur = 0;
    while (!aubrey[cur])
    {
        aubrey[cur] = true;
        cur = (cur + a) % l;
    }

    cur = 0;
    while (!sunny[cur])
    {
        sunny[cur] = true;
        cur = (cur + b) % l;
    }

    int answer = 0;
    for (int i = 0; i < l; ++i)
    {
        if (aubrey[i] && sunny[i])
        {
            ++answer;
        }
    }

    cout << answer << '\n';
}
int main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    test solve();

    return 0;
}