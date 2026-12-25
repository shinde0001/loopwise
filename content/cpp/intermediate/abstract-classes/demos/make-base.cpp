#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual int seats() const = 0;
};

int main() {
    Car c;
    std::cout << c.seats() << "\n";
    return 0;
}
