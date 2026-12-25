#include <iostream>

class Cabin {
public:
    void set_guests(int guests) {
        guests_ = guests;
    }
    int guests() {
        return guests_;
    }

private:
    int guests_ = 0;
};

int main() {
    Cabin c;
    c.set_guests(-5);
    std::cout << c.guests() << " guests\n";
    return 0;
}
