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

class Chair : public Car {
public:
    std::string kind() const override { return "chair"; }
    int seats() const override { return 2; }
};

std::unique_ptr<Car> make_car(const std::string& word) {
    if (word == "cabin") {
        return std::make_unique<Cabin>();
    }
    if (word == "gondola") {
        return std::make_unique<Gondola>();
    }
    if (word == "chair") {
        return std::make_unique<Chair>();
    }
    return nullptr;
}

int main() {
    std::string word;
    int total = 0;
    while (std::cin >> word) {
        std::unique_ptr<Car> car = make_car(word);
        if (car) {
            std::cout << car->kind() << ": " << car->seats() << " seats\n";
            total += car->seats();
        } else {
            std::cout << word << ": no such car\n";
        }
    }
    std::cout << "total: " << total << " seats\n";
    return 0;
}
