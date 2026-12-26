use std::cmp::Ordering;
use std::collections::BTreeSet;
use std::sync::atomic::{AtomicU32, Ordering as Atomic};

static LOOKS: AtomicU32 = AtomicU32::new(0);

fn looks() -> u32 {
    LOOKS.load(Atomic::Relaxed)
}

#[derive(Clone, Copy)]
struct Booking(u32);

impl PartialEq for Booking {
    fn eq(&self, other: &Booking) -> bool {
        LOOKS.fetch_add(1, Atomic::Relaxed);
        self.0 == other.0
    }
}

impl Eq for Booking {}

impl PartialOrd for Booking {
    fn partial_cmp(&self, other: &Booking) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Booking {
    fn cmp(&self, other: &Booking) -> Ordering {
        LOOKS.fetch_add(1, Atomic::Relaxed);
        self.0.cmp(&other.0)
    }
}

fn main() {
    let list: Vec<Booking> = (0..1000).map(Booking).collect();
    let set: BTreeSet<Booking> = list.iter().cloned().collect();
    let want = Booking(999);

    let before = looks();
    let in_vec = list.contains(&want);
    let linear = looks() - before;

    let before = looks();
    let in_sorted = list.binary_search(&want).is_ok();
    let binary = looks() - before;

    let before = looks();
    let in_set = set.contains(&want);
    let tree = looks() - before;

    println!("found: {} {} {}", in_vec, in_sorted, in_set);
    println!("Vec contains:      {} comparisons", linear);
    println!("sorted Vec search: {} comparisons", binary);
    println!("BTreeSet contains: {} comparisons", tree);
}
