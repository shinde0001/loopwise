#include <iostream>
#include <stdexcept>
#include <string>

class Counter {
public:
    void add(const std::string& text) {
        cabins_ += 1;
        int guests = std::stoi(text);
        if (guests < 0 || guests > 8) {
            throw std::runtime_error("impossible count");
        }
        total_ += guests;
    }
    int total() const { return total_; }
    int cabins() const { return cabins_; }

private:
    int total_ = 0;
    int cabins_ = 0;
};

int main() {
    Counter counter;
    std::string text;
    while (std::cin >> text) {
        try {
            counter.add(text);
        } catch (const std::exception& e) {
            std::cout << "Refused: " << text << "\n";
        }
    }
    std::cout << counter.total() << " guests in " << counter.cabins() << " cabins\n";
    return 0;
}
