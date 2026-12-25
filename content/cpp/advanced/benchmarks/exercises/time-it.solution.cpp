#include <algorithm>
#include <chrono>
#include <iostream>
#include <vector>

using Clock = std::chrono::steady_clock;

// Runs the work `rounds` times, measures each round, and gives back the times sorted.
template <typename Work>
std::vector<Clock::duration> measure(Work work, int rounds) {
    std::vector<Clock::duration> times;
    for (int i = 0; i < rounds; i++) {
        Clock::time_point start = Clock::now();
        work();
        Clock::time_point stop = Clock::now();
        times.push_back(stop - start);
    }
    std::sort(times.begin(), times.end());
    return times;
}

int main() {
    int rounds = 0;
    std::cin >> rounds;
    std::vector<int> seats(50000, 2);
    int calls = 0;
    long long checksum = 0;
    auto add_up = [&] {
        calls++;
        for (int s : seats) {
            checksum += s;
        }
    };
    std::vector<Clock::duration> times = measure(add_up, rounds);
    Clock::duration median = times[times.size() / 2];
    std::cout << "rounds of work: " << calls << "\n";
    std::cout << "times measured: " << times.size() << "\n";
    std::cout << "checksum: " << checksum << "\n";
    std::cout << "sorted, fastest first: " << (std::is_sorted(times.begin(), times.end()) ? "yes" : "no") << "\n";
    std::cout << "fastest <= median <= slowest: " << (times.front() <= median && median <= times.back() ? "yes" : "no") << "\n";
    return 0;
}
