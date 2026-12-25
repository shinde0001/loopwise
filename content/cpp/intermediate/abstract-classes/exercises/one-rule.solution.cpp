#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual int seats() const = 0;

    bool board(int n) {
        if (n < 1 || guests_ + n > seats()) {
            return false;
        }
        guests_ += n;
        return true;
    }
    int guests() const { return guests_; }

private:
    int guests_ = 0;
};

class Cabin : public Car {
public:
    std::string kind() const override { return "cabin"; }
    int seats() const override { return 8; }
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
    int seats() const override { return 4; }
};

void status(const Car& c) {
    std::cout << c.kind() << ": " << c.guests() << " of " << c.seats() << "\n";
}

int main() {
    Cabin cabin;
    Gondola gondola;
    std::string word;
    int n = 0;
    while (std::cin >> word >> n) {
        bool done = false;
        if (word == "cabin") {
            done = cabin.board(n);
        } else if (word == "gondola") {
            done = gondola.board(n);
        }
        std::cout << (done ? "ok" : "refused") << "\n";
    }
    status(cabin);
    status(gondola);
    return 0;
}
