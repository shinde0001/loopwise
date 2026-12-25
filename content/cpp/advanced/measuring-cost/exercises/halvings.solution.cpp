#include <iostream>

int main() {
    long long n = 0;
    std::cin >> n;
    int steps = 0;
    for (long long left = n; left > 1; left /= 2) {
        ++steps;
    }
    std::cout << n << " bookings: " << steps << " halvings\n";
    return 0;
}
