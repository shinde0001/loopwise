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

class Cabin {
public:
    Cabin(int number, int max_degrees) : number_(number), heater_(max_degrees) {}

    bool warm_up(int degrees) { return heater_.set(degrees); }
    std::string label() const {
        return "Cabin " + std::to_string(number_) + ", " + std::to_string(heater_.degrees()) + " degrees";
    }

private:
    int number_ = 0;
    Heater heater_;
};

int main() {
    Cabin c(4, 22);
    c.warm_up(30);
    c.warm_up(18);
    std::cout << c.label() << "\n";
    return 0;
}
