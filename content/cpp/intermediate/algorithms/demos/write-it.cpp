#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> waits = {4, 12, 7, 0, 15, 3};
    auto long_wait = [](int minutes) { return minutes > 10; };
    std::cout << "Long waits: " << std::count_if(waits.begin(), waits.end(), long_wait) << "\n";
    bool all_short = std::none_of(waits.begin(), waits.end(), long_wait);
    std::cout << "All short: " << (all_short ? "yes" : "no") << "\n";
    int total = std::accumulate(waits.begin(), waits.end(), 0);
    std::cout << "Total: " << total << " minutes\n";
    std::sort(waits.begin(), waits.end());
    std::cout << "Shortest: " << waits.front() << ", longest: " << waits.back() << "\n";
    return 0;
}
