#include <algorithm>
#include <iostream>
#include <random>
#include <vector>

// The fast version: the departures are sorted, so a binary search finds the next one.
int next_departure_fast(const std::vector<int>& times, int now) {
    auto it = std::lower_bound(times.begin(), times.end(), now);
    return it == times.end() ? -1 : *it;
}

// The slow version, so simple that it is easy to believe: look at every departure.
int next_departure_slow(const std::vector<int>& times, int now) {
    int best = -1;
    for (int t : times) {
        if (t >= now && (best == -1 || t < best)) {
            best = t;
        }
    }
    return best;
}

int main() {
    std::mt19937 random(2024);
    int differences = 0;
    for (int round = 0; round < 500; round++) {
        std::vector<int> times;
        int count = static_cast<int>(random() % 8);
        for (int i = 0; i < count; i++) {
            times.push_back(static_cast<int>(random() % 1440));
        }
        std::sort(times.begin(), times.end());
        int now = static_cast<int>(random() % 1440);
        if (next_departure_fast(times, now) != next_departure_slow(times, now)) {
            differences++;
        }
    }
    std::cout << "500 random timetables, differences: " << differences << "\n";
    return 0;
}
