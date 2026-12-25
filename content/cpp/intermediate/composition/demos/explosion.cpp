#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
};

class Cabin : public Car {
public:
    std::string kind() const override { return "cabin"; }
};

class HeatedCabin : public Cabin {
public:
    std::string kind() const override { return "heated cabin"; }
    bool warm_up(int degrees) {
        if (degrees < 0 || degrees > 22) {
            return false;
        }
        degrees_ = degrees;
        return true;
    }

private:
    int degrees_ = 0;
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
};

class HeatedGondola : public Gondola {
public:
    std::string kind() const override { return "heated gondola"; }
    bool warm_up(int degrees) {
        if (degrees > 22) {               // a copy, and the check for 0 is missing
            return false;
        }
        degrees_ = degrees;
        return true;
    }

private:
    int degrees_ = 0;
};

int main() {
    HeatedCabin c;
    HeatedGondola g;
    std::cout << c.kind() << ": " << (c.warm_up(-40) ? "set" : "refused") << "\n";
    std::cout << g.kind() << ": " << (g.warm_up(-40) ? "set" : "refused") << "\n";
    return 0;
}
