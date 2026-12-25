#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : free_(seats), seats_(seats) {}

    int free_seats() {
        return free_;
    }

private:
    int seats_ = 0;
    int free_ = 0;
};

int main() {
    Cabin c(8);
    std::cout << c.free_seats() << " free\n";
    return 0;
}
