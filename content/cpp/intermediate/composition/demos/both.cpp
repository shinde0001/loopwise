#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Heater {
public:
    explicit Heater(int max_degrees) : max_degrees_(max_degrees) {}
    bool set(int degrees) {
        if (degrees < 0 || degrees > max_degrees_) {
            return false;
        }
        degrees_ = degrees;
        return true;
    }
    int degrees() const { return degrees_; }

private:
    int max_degrees_ = 0;
    int degrees_ = 0;
};

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual void warm_up(int degrees) = 0;
};

class Cabin : public Car {
public:
    Cabin() : heater_(22) {}
    std::string kind() const override { return "cabin, " + std::to_string(heater_.degrees()) + " degrees"; }
    void warm_up(int degrees) override { heater_.set(degrees); }

private:
    Heater heater_;
};

class Gondola : public Car {
public:
    Gondola() : heater_(18) {}
    std::string kind() const override { return "gondola, " + std::to_string(heater_.degrees()) + " degrees"; }
    void warm_up(int degrees) override { heater_.set(degrees); }

private:
    Heater heater_;
};

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    fleet.push_back(std::make_unique<Cabin>());
    fleet.push_back(std::make_unique<Gondola>());
    for (const auto& car : fleet) {
        car->warm_up(20);
        std::cout << car->kind() << "\n";
    }
    return 0;
}
