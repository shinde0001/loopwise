#include <iostream>
#include <string>

class Tank {
public:
    explicit Tank(int capacity) : capacity_(capacity) {}

    bool fill(int litres) {
        if (litres < 1 || level_ + litres > capacity_) {
            return false;
        }
        level_ += litres;
        return true;
    }
    bool use(int litres) {
        if (litres < 1 || litres > level_) {
            return false;
        }
        level_ -= litres;
        return true;
    }
    int level() const {
        return level_;
    }
    int capacity() const {
        return capacity_;
    }
    int percent() const {
        return level_ * 100 / capacity_;
    }

private:
    int capacity_ = 1;
    int level_ = 0;
};

void show(const Tank& t) {
    std::cout << "Tank: " << t.level() << " of " << t.capacity() << " litres (" << t.percent() << "%)\n";
}

int main() {
    Tank tank(400);
    std::string order;
    while (std::cin >> order) {
        if (order == "show") {
            show(tank);
            continue;
        }
        int litres = 0;
        std::cin >> litres;
        bool done = false;
        if (order == "fill") {
            done = tank.fill(litres);
        } else if (order == "use") {
            done = tank.use(litres);
        }
        if (!done) {
            std::cout << "Refused\n";
        }
    }
    return 0;
}
