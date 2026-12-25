#include <iostream>
#include <string>
#include <vector>

class Cabin {
public:
    Cabin(int number, int guests) : number_(number), guests_(guests) {}
    Cabin(const Cabin& other) : number_(other.number_) {}
    Cabin& operator=(const Cabin& other) {
        guests_ = other.guests_;
        return *this;
    }
    ~Cabin() {}
    std::string text() const {
        return "Cabin " + std::to_string(number_) + ": " + std::to_string(guests_) + " guests";
    }

private:
    int number_;
    int guests_ = 0;
};

int main() {
    std::vector<Cabin> line;
    int number = 0;
    int guests = 0;
    while (std::cin >> number >> guests) {
        line.push_back(Cabin(number, guests));
    }
    std::vector<Cabin> spare = line;
    for (const Cabin& c : spare) {
        std::cout << c.text() << "\n";
    }
    if (!spare.empty()) {
        Cabin last = spare.front();
        last = spare.back();
        std::cout << "Last: " << last.text() << "\n";
    }
    return 0;
}
