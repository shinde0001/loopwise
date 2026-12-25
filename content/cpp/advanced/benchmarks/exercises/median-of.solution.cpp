#include <algorithm>
#include <iostream>
#include <vector>

// The median: the middle value after sorting. For an even count, the mean of the two middle values.
double median(std::vector<long long> times) {
    std::sort(times.begin(), times.end());
    std::size_t middle = times.size() / 2;
    if (times.size() % 2 == 1) {
        return static_cast<double>(times[middle]);
    }
    return (times[middle - 1] + times[middle]) / 2.0;
}

int main() {
    std::vector<long long> times;
    long long t = 0;
    // The customer types measured times in microseconds, at least one.
    while (std::cin >> t) {
        times.push_back(t);
    }
    std::cout << "median: " << median(times) << "\n";
    return 0;
}
