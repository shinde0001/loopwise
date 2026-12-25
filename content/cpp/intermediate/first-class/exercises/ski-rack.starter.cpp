#include <iostream>
#include <string>

class SkiRack {
public:
    bool put() {
        return false;
    }
    bool take() {
        return false;
    }
    int count() {
        return 0;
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
