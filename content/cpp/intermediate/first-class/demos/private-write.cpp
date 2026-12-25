#include <iostream>

class Cabin {
public:
    int guests() {
        return guests_;
    }

private:
    int guests_ = 0;
};

int main() {
    Cabin c;
    c.guests_ = -5;
    std::cout << c.guests() << " guests\n";
    return 0;
}
