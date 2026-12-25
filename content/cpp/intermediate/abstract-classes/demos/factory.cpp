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

// The only place that knows all the kinds.
std::unique_ptr<Car> make_car(const std::string& word) {
    if (word == "cabin") {
        return std::make_unique<Cabin>();
    }
    if (word == "gondola") {
        return std::make_unique<Gondola>();
    }
    return nullptr;
}

int main() {
    for (const std::string word : {"gondola", "bus", "cabin"}) {
        std::unique_ptr<Car> car = make_car(word);
        if (car) {
            std::cout << car->kind() << ": " << car->seats() << " seats\n";
        } else {
            std::cout << word << ": no such car\n";
        }
    }
    return 0;
}
