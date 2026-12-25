#include <array>
#include <deque>
#include <iostream>
#include <string>

int main() {
    std::array<std::string, 3> stations = {"Valley", "Midway", "Summit"};
    std::deque<int> parked = {3, 1};
    parked.push_back(4);
    std::cout << "Cabin " << parked.front() << " leaves " << stations[0] << "\n";
    parked.pop_front();
    std::cout << parked.size() << " cabins wait at " << stations.front() << "\n";
    std::cout << "Last stop: " << stations.back() << "\n";
    return 0;
}
