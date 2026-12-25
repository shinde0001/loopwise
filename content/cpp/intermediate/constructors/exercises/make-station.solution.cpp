#include <iostream>
#include <string>

class Station {
public:
    Station(const std::string& name, int height) : name_(name), height_(height) {}

    void describe() {
        std::cout << name_ << ": " << height_ << " m\n";
    }

private:
    std::string name_;
    int height_ = 0;
};

int main() {
    std::string name;
    int height = 0;
    while (std::cin >> name >> height) {
        Station s(name, height);
        s.describe();
    }
    return 0;
}
