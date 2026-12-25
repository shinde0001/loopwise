#include <algorithm>
#include <chrono>
#include <iostream>
#include <vector>

using Clock = std::chrono::steady_clock;

int main() {
    std::vector<int> seats(100000, 2);
    std::vector<Clock::duration> times;
    long long checksum = 0;
    for (int round = 0; round < 7; round++) {
        Clock::time_point start = Clock::now();
        long long sum = 0;
        for (int s : seats) {
            sum += s;
        }
        times.push_back(Clock::now() - start);
        checksum += sum;
    }
    std::sort(times.begin(), times.end());
    Clock::duration median = times[times.size() / 2];
    std::cout << "rounds: " << times.size() << "\n";
    std::cout << "checksum: " << checksum << "\n";
    std::cout << "fastest <= median <= slowest: " << (times.front() <= median && median <= times.back() ? "yes" : "no") << "\n";
    return 0;
}
