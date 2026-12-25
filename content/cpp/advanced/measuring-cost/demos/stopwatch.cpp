#include <chrono>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    for (int i = 1; i <= 1000000; ++i) {
        bookings.push_back(i);
    }
    for (int run = 1; run <= 3; ++run) {
        auto start = std::chrono::steady_clock::now();
        long long sum = 0;
        for (int b : bookings) {
            sum += b;
        }
        auto took = std::chrono::steady_clock::now() - start;
        auto us = std::chrono::duration_cast<std::chrono::microseconds>(took);
        std::cout << "Run " << run << ": " << us.count() << " microseconds (sum " << sum << ")\n";
    }
    return 0;
}
