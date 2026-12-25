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
    Station valley("Valley", 1050);
    Station top("Northern Peak", 2650);
    valley.describe();
    top.describe();
    return 0;
}
