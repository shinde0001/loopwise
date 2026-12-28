#include <iostream>
#include <string>

// The user types the number of records n, then n records: "tower date shake".
// A record is good when the tower is valley, middle or summit and the shake is from 0 to 25.
// Print one line "record 3: unknown tower" or "record 3: shake out of range" for each bad record
// (look at the tower first). Records are numbered from 1.
// At the end print "good: G of N".
int main() {
    int n = 0;
    std::cin >> n;
    int good = 0;
    for (int i = 1; i <= n; ++i) {
        std::string tower;
        std::string date;
        int shake = 0;
        std::cin >> tower >> date >> shake;
        if (tower != "valley" && tower != "middle" && tower != "summit") {
            std::cout << "record " << i << ": unknown tower\n";
        } else if (shake < 0 || shake > 25) {
            std::cout << "record " << i << ": shake out of range\n";
        } else {
            ++good;
        }
    }
    std::cout << "good: " << good << " of " << n << "\n";
    return 0;
}
