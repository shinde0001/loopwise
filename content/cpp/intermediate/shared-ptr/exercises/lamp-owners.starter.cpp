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
    // The first screen gets a new lamp here.

    std::string word;
    while (std::cin >> word) {
        // open, close, then print the line
    }
    return 0;
}
