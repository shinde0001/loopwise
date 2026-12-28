#include <array>
#include <iostream>
#include <string>
#include <vector>

const std::array<std::string, 3> place_names{"valley", "middle", "summit"};

bool one_hot(const std::string& name, std::array<int, 3>& x) {
    bool found = false;
    for (std::size_t i = 0; i < place_names.size(); ++i) {
        x[i] = name == place_names[i] ? 1 : 0;
        if (x[i] == 1) {
            found = true;
        }
    }
    return found;
}

int main() {
    const std::vector<std::string> starts{"summit", "valley", "middle", "harbour", "valley"};
    const std::array<int, 3> weights{5, 2, 6};

    for (const std::string& start : starts) {
        std::array<int, 3> x{};
        const bool known = one_hot(start, x);
        int minutes = 0;
        for (std::size_t i = 0; i < x.size(); ++i) {
            minutes += weights[i] * x[i];
        }
        std::cout << start << " -> " << x[0] << " " << x[1] << " " << x[2];
        if (known) {
            std::cout << "  extra minutes " << minutes << "\n";
        } else {
            std::cout << "  unknown place, ask a person\n";
        }
    }
    return 0;
}
