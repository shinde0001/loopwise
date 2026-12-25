#include <iostream>
#include <string>

class Hold {
public:
    explicit Hold(const std::string& what) : what_(what) {
        std::cout << what_ << " held\n";
    }
    ~Hold() {
        std::cout << what_ << " released\n";
    }
    Hold(const Hold&) = delete;
    Hold& operator=(const Hold&) = delete;

private:
    std::string what_;
};

int main() {
    Hold brake("Brake");
    Hold doors("Doors");
    std::cout << "Repairing the cabin\n";
    return 0;
}
