#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual int seats() const = 0;
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
    // seats: forgotten
};

int main() {
    Gondola g;
    std::cout << g.kind() << "\n";
    return 0;
}
