#include <iostream>
#include <string>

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

class Gondola {
public:
    explicit Gondola(int number) : number_(number), heater_(18) {}

    bool warm_up(int degrees) { return heater_.set(degrees); }
    std::string label() const {
        return "Gondola " + std::to_string(number_) + ", " + std::to_string(heater_.degrees()) + " degrees";
    }

private:
    int number_ = 0;
    Heater heater_;
};

int main() {
    Gondola g(5);
    int degrees = 0;
    while (std::cin >> degrees) {
        std::cout << (g.warm_up(degrees) ? "ok" : "refused") << "\n";
    }
    std::cout << g.label() << "\n";
    return 0;
}
