#include <algorithm>
#include <chrono>
#include <iostream>
#include <vector>

using Clock = std::chrono::steady_clock;

int main() {
    for (int n : {2000, 4000, 8000}) {
        std::vector<int> numbers;
        for (int i = 0; i < n; i++) {
            numbers.push_back(i);
        }
        long long found = 0;
        Clock::time_point start = Clock::now();
        for (int wanted = 0; wanted < 500; wanted++) {
            found += std::count(numbers.begin(), numbers.end(), wanted * 13);
        }
        Clock::time_point stop = Clock::now();
        auto us = std::chrono::duration_cast<std::chrono::microseconds>(stop - start);
        std::cout << n << " bookings: " << us.count() << " microseconds, found " << found << "\n";
    }
    return 0;
}
