#include <array>
#include <iostream>
#include <string>
#include <vector>

struct Ride {
    int number;
    int label;
    int tower;
};

const std::array<std::string, 3> label_names{"fine", "worn", "cracked"};
const std::array<std::string, 3> tower_names{"valley", "middle", "summit"};

int main() {
    const std::vector<Ride> rides{
        {1, 0, 0}, {2, 1, 0}, {3, 2, 0},
        {4, 0, 0}, {5, 1, 0}, {6, 2, 0},
        {7, 0, 1}, {8, 1, 1}, {9, 1, 2},
    };
    std::array<std::array<int, 3>, 3> counts{};

    for (const Ride& ride : rides) {
        ++counts[ride.label][ride.tower];
    }

    for (std::size_t label = 0; label < label_names.size(); ++label) {
        for (std::size_t tower = 0; tower < tower_names.size(); ++tower) {
            std::cout << label_names[label] << " wheels from " << tower_names[tower] << ": "
                      << counts[label][tower];
            if (counts[label][tower] == 0) {
                std::cout << "  <- nobody yet";
            }
            std::cout << "\n";
        }
    }
    return 0;
}
