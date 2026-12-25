#include <iostream>
#include <string>

struct Lamp {
    std::string name_;
    explicit Lamp(const std::string& name) : name_(name) {
        std::cout << name_ << " on\n";
    }
    ~Lamp() {
        std::cout << name_ << " off\n";
    }
};

int main() {
    Lamp hall("Hall");
    for (int i = 1; i <= 2; i++) {
        Lamp platform("Platform");
        std::cout << "Cabin " << i << " leaves\n";
    }
    Lamp office("Office");
    return 0;
}
