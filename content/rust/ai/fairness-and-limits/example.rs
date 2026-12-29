struct Group {
    name: &'static str,
    tickets: u32,
    right: u32,
}

fn percent(right: u32, tickets: u32) -> f32 {
    100.0 * right as f32 / tickets as f32
}

fn main() {
    let groups = [
        Group { name: "without a bar", tickets: 900, right: 900 },
        Group { name: "with a bar", tickets: 100, right: 78 },
    ];
    let tickets: u32 = groups.iter().map(|g| g.tickets).sum();
    let right: u32 = groups.iter().map(|g| g.right).sum();
    println!("all sevens:   {} of {} right, {:.1} percent", right, tickets, percent(right, tickets));
    let mut weakest = &groups[0];
    for g in &groups {
        println!("{:<13} {} of {} right, {:.1} percent", g.name, g.right, g.tickets, percent(g.right, g.tickets));
        if percent(g.right, g.tickets) < percent(weakest.right, weakest.tickets) {
            weakest = g;
        }
    }
    println!("weakest group: {}", weakest.name);
}
