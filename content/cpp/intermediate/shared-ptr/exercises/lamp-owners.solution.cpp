#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Lamp {
public:
    Lamp() { std::cout << "Lamp on\n"; }
    ~Lamp() { std::cout << "Lamp off\n"; }
};

int main() {
    std::vector<std::shared_ptr<Lamp>> screens;
    screens.push_back(std::make_shared<Lamp>());

    std::string word;
    while (std::cin >> word) {
        if (word == "open" && !screens.empty()) {
            screens.push_back(screens.back());
        } else if (word == "close" && !screens.empty()) {
            screens.pop_back();
        }
        long owners = screens.empty() ? 0 : screens.front().use_count();
        std::cout << "screens: " << screens.size() << ", owners: " << owners << "\n";
    }
    return 0;
}
