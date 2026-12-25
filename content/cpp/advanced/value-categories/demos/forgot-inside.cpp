#include <deque>
#include <iostream>
#include <string>

struct Ticket {
    std::string name_;
    explicit Ticket(std::string name) : name_(name) {}
    Ticket(const Ticket& other) : name_(other.name_) { std::cout << "copy of " << name_ << "\n"; }
    Ticket(Ticket&& other) : name_(std::move(other.name_)) { std::cout << "move of " << name_ << "\n"; }
};

class Archive {
public:
    void keep(const Ticket& t) {
        tickets_.push_back(t);
    }
    void keep(Ticket&& t) {
        std::cout << "keep(Ticket&&) runs\n";
        tickets_.push_back(t);
    }

private:
    std::deque<Ticket> tickets_;
};

int main() {
    Archive archive;
    Ticket done("Cleo");
    archive.keep(std::move(done));
    return 0;
}
