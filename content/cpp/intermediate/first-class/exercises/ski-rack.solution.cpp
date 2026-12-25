#include <iostream>
#include <string>

class SkiRack {
public:
    bool put() {
        if (skis_ == places_) {
            return false;
        }
        skis_++;
        return true;
    }
    bool take() {
        if (skis_ == 0) {
            return false;
        }
        skis_--;
        return true;
    }
    int count() {
        return skis_;
    }

private:
    int skis_ = 0;
    int places_ = 6;
};

int main() {
    SkiRack rack;
    std::string order;
    while (std::cin >> order) {
        bool done = false;
        if (order == "put") {
            done = rack.put();
        } else if (order == "take") {
            done = rack.take();
        }
        std::cout << (done ? "ok" : "refused") << "\n";
    }
    std::cout << "Skis: " << rack.count() << "\n";
    return 0;
}
