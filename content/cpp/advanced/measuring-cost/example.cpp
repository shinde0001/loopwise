#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    for (int i = 1; i <= 1000; ++i) {
        bookings.push_back(i * 10);
    }
    int wanted = 9990;
    int linear = 0;
    auto found = std::find_if(bookings.begin(), bookings.end(), [&linear, wanted](int b) { ++linear; return b == wanted; });
    int binary = 0;
    auto low = std::lower_bound(bookings.begin(), bookings.end(), wanted, [&binary](int b, int w) { ++binary; return b < w; });
    std::cout << "Linear: " << linear << " looks\n";
    std::cout << "Binary: " << binary << " looks\n";
    std::cout << "Same booking: " << (found == low ? "yes" : "no") << "\n";
    return 0;
}
