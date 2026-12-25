#include <iostream>
#include <set>

int main() {
    int from = 0;
    int to = 0;
    std::cin >> from >> to;
    std::multiset<int> bookings;
    int t = 0;
    while (std::cin >> t) {
        bookings.insert(t);
    }
    auto first = bookings.lower_bound(from);
    auto last = bookings.upper_bound(to);
    int count = 0;
    for (auto it = first; it != last; ++it) {
        ++count;
    }
    std::cout << count << " bookings";
    for (auto it = first; it != last; ++it) {
        std::cout << " " << *it;
    }
    std::cout << "\n";
    return 0;
}
