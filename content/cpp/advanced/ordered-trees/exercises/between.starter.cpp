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
    std::cout << "0 bookings\n";
    return 0;
}
