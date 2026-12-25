#include <iostream>

class Wind {
public:
    Wind(int speed, int gust) : speed_(speed), gust_(gust) {}

    bool is_calm() const {
        return speed_ < 40 && gust_ < 60;
    }
    int strongest() const {
        return gust_ > speed_ ? gust_ : speed_;
    }

private:
    int speed_ = 0;
    int gust_ = 0;
};

void show(const Wind& w) {
    std::cout << "Strongest: " << w.strongest() << " km/h, ";
    std::cout << (w.is_calm() ? "go" : "stop") << "\n";
}

int main() {
    Wind morning(35, 52);
    Wind noon(45, 70);
    show(morning);
    show(noon);
    return 0;
}
