#include <iostream>
#include <stdexcept>
#include <string>

class Counter {
public:
    void add(const std::string& text) {
        int guests = std::stoi(text);
        if (guests < 0) {
            throw std::runtime_error("negative guests");
        }
        total_ += guests;
        cabins_ += 1;
    }
    int total() const { return total_; }
    int cabins() const { return cabins_; }

private:
    int total_ = 0;
    int cabins_ = 0;
};

int main() {
    Counter counter;
    for (std::string text : {"8", "-5", "6"}) {
        try {
            counter.add(text);
        } catch (const std::exception& e) {
            std::cout << "Refused: " << text << "\n";
        }
    }
    std::cout << counter.total() << " guests in " << counter.cabins() << " cabins\n";
    return 0;
}
