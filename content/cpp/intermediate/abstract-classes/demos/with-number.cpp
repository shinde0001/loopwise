#include <iostream>
#include <string>

class Car {
public:
    explicit Car(int number) : number_(number) {}
    virtual ~Car() = default;

    virtual std::string kind() const = 0;
    virtual int seats() const = 0;

    std::string label() const {
        return kind() + " " + std::to_string(number_) + ": " + std::to_string(seats()) + " seats";
    }

private:
    int number_ = 0;
};

class Gondola : public Car {
public:
    explicit Gondola(int number) : Car(number) {}
    std::string kind() const override { return "Gondola"; }
    int seats() const override { return 4; }
};

int main() {
    Gondola g(5);
    std::cout << g.label() << "\n";
    return 0;
}
