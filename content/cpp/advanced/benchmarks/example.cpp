#include <algorithm>
#include <chrono>
#include <iostream>
#include <unordered_map>
#include <vector>

using Clock = std::chrono::steady_clock;

// Runs the work several times and gives back the median time of one round.
template <typename Work>
Clock::duration median_time(Work work, int rounds) {
    std::vector<Clock::duration> times;
    for (int i = 0; i < rounds; i++) {
        Clock::time_point start = Clock::now();
        work();
        Clock::time_point stop = Clock::now();
        times.push_back(stop - start);
    }
    std::sort(times.begin(), times.end());
    return times[times.size() / 2];
}

int main() {
    std::vector<int> numbers;
    std::unordered_map<int, int> seats_of;
    for (int i = 0; i < 5000; i++) {
        numbers.push_back(i * 7);
        seats_of[i * 7] = i % 5;
    }

    long long found_in_list = 0;
    long long found_in_map = 0;
    auto in_list = [&] {
        for (int wanted = 0; wanted < 35000; wanted += 70) {
            found_in_list += std::count(numbers.begin(), numbers.end(), wanted);
        }
    };
    auto in_map = [&] {
        for (int wanted = 0; wanted < 35000; wanted += 70) {
            found_in_map += static_cast<long long>(seats_of.count(wanted));
        }
    };

    Clock::duration list_time = median_time(in_list, 5);
    Clock::duration map_time = median_time(in_map, 5);
    std::cout << "same answer: " << (found_in_list == found_in_map ? "yes" : "no") << "\n";
    std::cout << "map more than 20 times faster: " << (map_time * 20 < list_time ? "yes" : "no") << "\n";
    return 0;
}
