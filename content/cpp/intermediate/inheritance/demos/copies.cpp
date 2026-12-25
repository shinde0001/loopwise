#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}
    bool board(int n) {
        if (n < 1 || guests_ + n > seats_) {   // fixed last week
            return false;
        }
        guests_ += n;
        return true;
    }
    int guests() const { return guests_; }

private:
    int seats_ = 0;
    int guests_ = 0;
};

// A copy of Cabin, made two winters ago, with a load added.
class GoodsCabin {
public:
    GoodsCabin(int seats, int max_kg) : seats_(seats), max_kg_(max_kg) {}
    bool board(int n) {
        if (n < 1) {                           // the old rule
            return false;
        }
        guests_ += n;
        return true;
    }
    int guests() const { return guests_; }
    int max_kg() const { return max_kg_; }

private:
    int seats_ = 0;
    int max_kg_ = 0;
    int guests_ = 0;
};

int main() {
    Cabin c(2);
    GoodsCabin g(2, 500);
    c.board(5);
    g.board(5);
    std::cout << "Cabin: " << c.guests() << " guests on 2 seats\n";
    std::cout << "Goods cabin: " << g.guests() << " guests on 2 seats\n";
    return 0;
}
