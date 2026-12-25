#include <iostream>
#include <memory>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual int seats() const = 0;
};

class Cabin : public Car {
public:
    std::string kind() const override { return "cabin"; }
    int seats() const override { return 8; }
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
    int seats() const override { return 4; }
};

// Write the class Chair and the function make_car here.

int main() {
    std::string word;
    int total = 0;
    while (std::cin >> word) {
        std::cout << word << ": ?\n";
    }
    std::cout << "total: " << total << " seats\n";
    return 0;
}
