#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    for (int n : {100, 1000}) {
        std::vector<int> seen;
        long long looks = 0;
        for (int booking = 1; booking <= n; ++booking) {
            auto same = [&looks, booking](int b) { ++looks; return b == booking; };
            if (std::find_if(seen.begin(), seen.end(), same) == seen.end()) {
                seen.push_back(booking);
            }
        }
        std::cout << n << " bookings: " << looks << " looks\n";
    }
    return 0;
}
