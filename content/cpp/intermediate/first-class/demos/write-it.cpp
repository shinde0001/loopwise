#include <iostream>

class Turnstile {
public:
    void pass() {
        count_++;
    }
    bool give_back() {
        if (count_ == 0) {
            return false;
        }
        count_--;
        return true;
    }
    int count() {
        return count_;
    }

private:
    int count_ = 0;
};

int main() {
    Turnstile gate;
    gate.pass();
    gate.pass();
    gate.give_back();
    std::cout << "Passed: " << gate.count() << "\n";
    return 0;
}
