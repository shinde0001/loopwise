#include <iostream>
#include <string>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    bool board(int n) {
        if (n < 1 || guests_ + n > seats_) {
            return false;
        }
        guests_ += n;
        return true;
    }
    std::string label() const {
        return "Cabin " + std::to_string(number_) + ": " + std::to_string(guests_) + " guests";
    }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
};

int main() {
    Cabin c(4, 8);
    std::string order;
    while (std::cin >> order) {
        if (order == "board") {
            int n = 0;
            std::cin >> n;
            std::cout << (c.board(n) ? "ok" : "refused") << "\n";
        }
    }
    std::cout << c.label() << "\n";
    return 0;
}
