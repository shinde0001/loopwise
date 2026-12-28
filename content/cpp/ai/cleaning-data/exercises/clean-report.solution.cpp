#include <iostream>
#include <vector>

struct Reading {
    int minute;
    double degrees;
};

// The user types n, then n pairs "minute degrees".
// -999 means no reading. A value below -40 or above 125 is impossible.
// A reading with the same minute and the same degrees as the last KEPT reading is a copy.
// Print a line for every reading that is left out: "minute 3: no reading",
// "minute 5: impossible value" or "minute 4: sent twice" (check in this order).
// Then print "8 raw = 5 kept + 1 missing + 1 wrong + 1 copies".
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<Reading> clean;
    int missing = 0;
    int wrong = 0;
    int copies = 0;
    for (int i = 0; i < n; ++i) {
        Reading r{0, 0.0};
        std::cin >> r.minute >> r.degrees;
        if (r.degrees == -999.0) {
            std::cout << "minute " << r.minute << ": no reading\n";
            ++missing;
        } else if (r.degrees < -40.0 || r.degrees > 125.0) {
            std::cout << "minute " << r.minute << ": impossible value\n";
            ++wrong;
        } else if (!clean.empty() && clean.back().minute == r.minute && clean.back().degrees == r.degrees) {
            std::cout << "minute " << r.minute << ": sent twice\n";
            ++copies;
        } else {
            clean.push_back(r);
        }
    }
    std::cout << n << " raw = " << clean.size() << " kept + " << missing << " missing + " << wrong
              << " wrong + " << copies << " copies\n";
    return 0;
}
