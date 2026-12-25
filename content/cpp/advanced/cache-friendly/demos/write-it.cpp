#include <iostream>
#include <vector>

int main() {
    const std::size_t stations = 300;
    const std::size_t sensors = 200;
    // One row for each station, one column for each sensor, all in one vector.
    std::vector<int> wind(stations * sensors, 2);

    long long by_station = 0;
    for (std::size_t s = 0; s < stations; s++) {
        for (std::size_t k = 0; k < sensors; k++) {
            by_station += wind[s * sensors + k];
        }
    }
    long long by_sensor = 0;
    for (std::size_t k = 0; k < sensors; k++) {
        for (std::size_t s = 0; s < stations; s++) {
            by_sensor += wind[s * sensors + k];
        }
    }
    std::cout << "by station: " << by_station << "\n";
    std::cout << "by sensor:  " << by_sensor << "\n";
    return 0;
}
