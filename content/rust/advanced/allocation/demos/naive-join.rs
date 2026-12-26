// file: main.rs
mod counter;

#[global_allocator]
static COUNTING: counter::Counting = counter::Counting;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

    let before = counter::asks();
    let mut label = String::new();
    for _ in 0..20 {
        for p in ports {
            label = format!("{}{};", label, p);
        }
    }
    let middle = counter::asks();

    let mut better = String::with_capacity(label.len());
    for _ in 0..20 {
        for p in ports {
            better.push_str(p);
            better.push(';');
        }
    }
    let after = counter::asks();

    println!("same text: {}", label == better);
    println!("with format!: {} asks", middle - before);
    println!("with push_str: {} ask", after - middle);
}

// file: counter.rs
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct Counting;

static ASKS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ASKS.fetch_add(1, Ordering::Relaxed);
        unsafe { System.alloc(layout) }
    }

    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        unsafe { System.dealloc(ptr, layout) }
    }
}

pub fn asks() -> usize {
    ASKS.load(Ordering::Relaxed)
}
