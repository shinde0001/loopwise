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
        tickets_.push_back(std::move(t));
    }

private:
    std::deque<Ticket> tickets_;
};

Ticket make_ticket(std::string name) {
    return Ticket(name);
}

int main() {
    Archive archive;
    Ticket mine("Ana");
    archive.keep(mine);
    std::cout << "still mine: " << mine.name_ << "\n";
    archive.keep(make_ticket("Ben"));
    Ticket done("Cleo");
    archive.keep(std::move(done));
    return 0;
}
