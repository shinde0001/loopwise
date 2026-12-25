#include <chrono>
#include <iostream>
#include <vector>

using Clock = std::chrono::steady_clock;

int main() {
    std::vector<int> numbers(200000, 3);
    long long checksum = 0;
    for (int round = 1; round <= 5; round++) {
        Clock::time_point start = Clock::now();
        long long sum = 0;
        for (int n : numbers) {
            sum += n;
        }
        Clock::time_point stop = Clock::now();
        checksum += sum;
        auto us = std::chrono::duration_cast<std::chrono::microseconds>(stop - start);
        std::cout << "round " << round << ": " << us.count() << " microseconds\n";
    }
    std::cout << "checksum: " << checksum << "\n";
    return 0;
}
