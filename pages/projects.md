---
title: Projects - Sakib Reza
display: Projects
description: List of projects that I am proud of
wrapperClass: 'text-center'
art: dots
projects:
  Linux & Desktop:
    - name: 'kspatium'
      link: 'https://github.com/sakibreza229/kspatium'
      desc: 'A sleek, ultra-minimalist Plasma 6 applet'
      icon: 'i-simple-icons-kde'
    - name: 'linux-mid-scroll'
      link: 'https://github.com/sakibreza229/linux-mid-scroll'
      desc: 'Windows-style middle-click autoscroll for Linux'
      icon: 'i-simple-icons-linux'

  CLI & Terminal:
    - name: 'CraftFetch'
      link: 'https://github.com/sakibreza229/CraftFetch'
      desc: 'A modular, lightweight configuration manager for Fastfetch that brings style to your terminal'
      icon: 'i-ri-terminal-box-line'
---

<!-- @layout-full-width -->
<ListProjects :projects="frontmatter.projects" />
